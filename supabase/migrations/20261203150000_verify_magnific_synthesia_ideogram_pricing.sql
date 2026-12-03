-- Prices checked against official pricing pages on 2026-12-03.
update public.tools set pricing_display = 'Fra $20/md (Premium) eller $14,50/md ved årlig betaling; kommerciel licens inkluderet'
where slug = 'freepik-ai' and locale = 'da';
update public.tools set pricing_display = 'From $20/mo (Premium) or $14.50/mo billed yearly; commercial licence included'
where slug = 'freepik-ai' and locale = 'en';

update public.tools set pricing_display = 'Gratis (Basic) eller fra $19/md (Starter; $14/md ved årlig betaling)'
where slug = 'synthesia' and locale = 'da';
update public.tools set pricing_display = 'Free (Basic) or from $19/mo (Starter; $14/mo billed yearly)'
where slug = 'synthesia' and locale = 'en';

update public.tools set pricing_display = 'Gratis (ugentlige kreditter) eller fra $20/md (Plus; $15/md ved årlig betaling)'
where slug = 'ideogram' and locale = 'da';
update public.tools set pricing_display = 'Free (weekly credits) or from $20/mo (Plus; $15/mo billed yearly)'
where slug = 'ideogram' and locale = 'en';
