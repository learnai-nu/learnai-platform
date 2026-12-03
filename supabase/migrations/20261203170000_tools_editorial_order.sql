-- Editorial order for the tools catalogue: Claude, ChatGPT, Google Gemini first,
-- then the rest alphabetically by name. The catalogue now sorts by featured, then sort_order.
update public.tools set featured = true where slug = 'claude-anthropic';

update public.tools set sort_order = case slug
    when 'claude-anthropic' then 0
    when 'chatgpt' then 1
    when 'google-gemini' then 2
  end
where slug in ('claude-anthropic', 'chatgpt', 'google-gemini');

with ranked as (
  select slug, locale, row_number() over (partition by locale order by lower(name)) + 2 as rn
  from public.tools
  where slug not in ('claude-anthropic', 'chatgpt', 'google-gemini')
)
update public.tools t set sort_order = r.rn
from ranked r
where t.slug = r.slug and t.locale = r.locale;
