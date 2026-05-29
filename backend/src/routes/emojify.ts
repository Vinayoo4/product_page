import { Router, Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { authenticateToken } from './auth';
import { readJson, writeJson } from '../storage/jsonStore';
import { EmojiMappingRule, TransformationHistory } from '../../../shared/types/emoji';
import { User } from '../../../shared/types/user';

const router = Router();
const RULES_FILE = 'seed/emoji_rules.json';
const HISTORY_FILE = 'product/transformation_history.json';

interface AuthRequest extends Request {
  user?: User;
}

function applyEmojis(text: string, rules: EmojiMappingRule[]): string {
  let result = text;
  const sortedRules = [...rules].sort((a, b) => b.keyword.length - a.keyword.length);
  for (const rule of sortedRules) {
    const regex = new RegExp(`\\b${rule.keyword}\\b`, 'gi');
    result = result.replace(regex, (match: string): string => {
      if (!rule.emojis || rule.emojis.length === 0) return match;
      const emoji = rule.emojis[Math.floor(Math.random() * rule.emojis.length)];
      if (rule.fallback_strategy === 'replace') return emoji || match;
      return `${match} ${emoji}`;
    });
  }
  return result;
}

router.post('/transform', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) { res.status(401).json({ error: 'Unauthorized' }); return; }
  const { text } = req.body;
  if (!text) { res.status(400).json({ error: 'Text is required' }); return; }
  const rules = await readJson<EmojiMappingRule[]>(RULES_FILE, []);
  const emojified = applyEmojis(text, rules);
  const historyItem: TransformationHistory = {
    id: `tx_${uuidv4()}`,
    user_id: req.user.id,
    original_text: text,
    emojified_output: emojified,
    timestamp: Date.now(),
    is_synced: true
  };
  const history = await readJson<TransformationHistory[]>(HISTORY_FILE, []);
  history.push(historyItem);
  await writeJson(HISTORY_FILE, history);
  res.json({ transformation: historyItem });
});

router.post('/sync', authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) { res.status(401).json({ error: 'Unauthorized' }); return; }
  const { transformations } = req.body as { transformations: TransformationHistory[] };
  if (!transformations || !Array.isArray(transformations)) {
    res.status(400).json({ error: 'Transformations array is required' });
    return;
  }
  const history = await readJson<TransformationHistory[]>(HISTORY_FILE, []);
  const newTransformations = transformations.map(t => ({
    ...t,
    user_id: req.user!.id,
    is_synced: true,
    id: t.id.startsWith('tx_') ? t.id : `tx_${uuidv4()}`
  }));
  for (const newTx of newTransformations) {
    if (!history.find(h => h.id === newTx.id)) {
      history.push(newTx);
    }
  }
  await writeJson(HISTORY_FILE, history);
  res.json({ success: true, synced: newTransformations.length });
});

export default router;
