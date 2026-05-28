import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { authenticateToken } from './auth';
import { readJson, writeJson } from '../storage/jsonStore';
import { Quote, DeliveryRecord, UserFavorite } from '../../../shared/types/quote';
import { User } from '../../../shared/types/user';

const router = Router();
const QUOTES_FILE = 'seed/quotes.json';
const DELIVERY_FILE = 'product/delivery_ledger.json';
const FAVORITES_FILE = 'product/user_favorites.json';

interface AuthRequest extends Request {
  user?: User;
}

router.get('/daily', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) { res.status(401).json({ error: 'Unauthorized' }); return; }

  const today = new Date().toISOString().split('T')[0];
  if (!today) { res.status(500).json({ error: 'Failed to generate date' }); return; }

  const ledgers = await readJson<DeliveryRecord[]>(DELIVERY_FILE, []);
  let todayRecord = ledgers.find(l => l.user_id === req.user!.id && l.date === today);
  const allQuotes = await readJson<Quote[]>(QUOTES_FILE, []);

  if (!todayRecord) {
    const activeThemes = req.user.preferences.active_themes || ['motivation'];
    const filteredQuotes = allQuotes.filter(q => activeThemes.includes(q.theme));
    const quotesToUse = filteredQuotes.length > 0 ? filteredQuotes : allQuotes;

    if (quotesToUse.length === 0) {
       res.status(404).json({ error: 'No quotes found for active themes.' });
       return;
    }

    const selectedQuote = quotesToUse[Math.floor(Math.random() * quotesToUse.length)];
    if (!selectedQuote || !selectedQuote.id) {
      res.status(500).json({ error: 'Failed to select quote' });
      return;
    }

    const newRecord: DeliveryRecord = {
      delivery_id: `dlv_${uuidv4()}`,
      user_id: req.user.id as string,
      date: today as string,
      quote_id: selectedQuote.id as string,
      delivered_timestamp: Date.now()
    };
    ledgers.push(newRecord);
    await writeJson(DELIVERY_FILE, ledgers);
    todayRecord = newRecord;
  }

  if (!todayRecord) {
    res.status(500).json({ error: 'Failed to find record' });
    return;
  }

  const currentQuote = allQuotes.find(q => q.id === todayRecord!.quote_id);
  res.json({ quote: currentQuote || null, delivery: todayRecord });
});

router.post('/favorites', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) { res.status(401).json({ error: 'Unauthorized' }); return; }

  const { quote_id } = req.body;
  if (!quote_id) { res.status(400).json({ error: 'quote_id is required' }); return; }

  const favorites = await readJson<UserFavorite[]>(FAVORITES_FILE, []);
  const existing = favorites.find(f => f.user_id === req.user!.id && f.target_type === 'QUOTE' && f.target_id === quote_id);

  if (existing) { res.json({ favorite: existing }); return; }

  const newFav: UserFavorite = {
    favorite_id: `fav_${uuidv4()}`,
    user_id: req.user.id,
    target_type: 'QUOTE',
    target_id: quote_id,
    saved_at: Date.now()
  };
  favorites.push(newFav);
  await writeJson(FAVORITES_FILE, favorites);
  res.json({ favorite: newFav });
});

router.get('/favorites', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) { res.status(401).json({ error: 'Unauthorized' }); return; }
  const favorites = await readJson<UserFavorite[]>(FAVORITES_FILE, []);
  const userFavorites = favorites.filter(f => f.user_id === req.user!.id && f.target_type === 'QUOTE');
  res.json({ favorites: userFavorites });
});

router.delete('/favorites/:quote_id', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) { res.status(401).json({ error: 'Unauthorized' }); return; }
  const quote_id = req.params.quote_id;
  const favorites = await readJson<UserFavorite[]>(FAVORITES_FILE, []);
  const filtered = favorites.filter(f => !(f.user_id === req.user!.id && f.target_type === 'QUOTE' && f.target_id === quote_id));
  await writeJson(FAVORITES_FILE, filtered);
  res.json({ success: true });
});

export default router;
