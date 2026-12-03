-- Editorial review of recommended tools in use cases, December 2026 (both locales).
-- Renamed / outdated product names:
update public.use_cases set recommended_tools = array_replace(recommended_tools, 'ChatGPT (GPT-4o)', 'ChatGPT');             -- GPT-4o retired in ChatGPT
update public.use_cases set recommended_tools = array_replace(recommended_tools, 'ChatGPT Team', 'ChatGPT Business');      -- plan renamed 2025
update public.use_cases set recommended_tools = array_replace(recommended_tools, 'ChatGPT with Travel Plugins', 'ChatGPT'); -- plugins retired 2024
update public.use_cases set recommended_tools = array_replace(recommended_tools, 'ChatGPT Personal Tutor', 'ChatGPT');     -- not a product
update public.use_cases set recommended_tools = array_replace(recommended_tools, 'Claude 3.5 Sonnet', 'Claude');           -- retired model
update public.use_cases set recommended_tools = array_replace(recommended_tools, 'Claude.ai', 'Claude');                   -- consistent naming
update public.use_cases set recommended_tools = array_replace(recommended_tools, 'Grammarly Business', 'Grammarly (Superhuman)'); -- company rebrand Oct 2025
update public.use_cases set recommended_tools = array_replace(recommended_tools, 'Miro Assist', 'Miro AI');                -- product renamed
update public.use_cases set recommended_tools = array_replace(recommended_tools, 'Azure OpenAI', 'Microsoft Foundry');      -- platform renamed

-- Discontinued products:
-- Woebot: consumer app closed 30 June 2025. Replace with Wysa where Wysa is not already listed.
update public.use_cases set recommended_tools = array_replace(recommended_tools, 'Woebot', 'Wysa')
  where 'Woebot' = any(recommended_tools) and not 'Wysa' = any(recommended_tools);
update public.use_cases set recommended_tools = array_remove(recommended_tools, 'Woebot');
-- Babylon AI: company closed 2023.
update public.use_cases set recommended_tools = array_remove(recommended_tools, 'Babylon AI');
-- Perspective API: Google shuts it down 31 December 2026.
update public.use_cases set recommended_tools = array_remove(recommended_tools, 'Perspective API');

-- Software development: recommend Claude Code instead of ChatGPT.
update public.use_cases set recommended_tools = array_replace(recommended_tools, 'ChatGPT', 'Claude Code')
  where slug in ('accelereret-softwareudvikling', 'accelerated-software-development');
