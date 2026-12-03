-- Clarify Grok Bot pricing: no standalone plan; bundled with xAI/X and Cursor plans.
update public.tools
set pricing_display = 'Intet separat abonnement: indgår i betalte Grok-/X-abonnementer eller i Cursor Pro (fra $20/md)'
where slug = 'grok-bot' and locale = 'da';
update public.tools
set pricing_display = 'No standalone plan: included in paid Grok/X subscriptions or in Cursor Pro (from $20/mo)'
where slug = 'grok-bot' and locale = 'en';
