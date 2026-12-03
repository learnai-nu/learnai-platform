-- Grok pricing checked on grok.com/plans on 2026-12-03:
-- one subscription across Grok, Cursor and X: Plus $8, Premium $30, Super $100, Ultra $200.
-- Grok Bot is included from Premium.
update public.tools set pricing_display = 'Fra $8/md (Plus); samlet abonnement for Grok, X og Cursor'
where slug = 'grok-xai' and locale = 'da';
update public.tools set pricing_display = 'From $8/mo (Plus); one subscription for Grok, X and Cursor'
where slug = 'grok-xai' and locale = 'en';

update public.tools set pricing_display = 'Indgår i Grok/X-abonnementet fra Premium ($30/md)'
where slug = 'grok-bot' and locale = 'da';
update public.tools set pricing_display = 'Included in the Grok/X subscription from Premium ($30/mo)'
where slug = 'grok-bot' and locale = 'en';
