-- DALL-E 3 has been replaced by native image generation in ChatGPT.
update public.use_cases
set recommended_tools = array_replace(recommended_tools, 'DALL-E 3', 'ChatGPT')
where slug in ('automatiseret-generering-billeder', 'automated-generation-relevant-images')
  and 'DALL-E 3' = any(recommended_tools);
