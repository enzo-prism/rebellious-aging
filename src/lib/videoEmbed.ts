export const videoEmbed = (id: string, autoplay = false) => {
  const host = autoplay ? 'www.youtube.com' : 'www.youtube-nocookie.com';
  const options = autoplay ? 'autoplay=1&cc_load_policy=1&' : '';
  return `https://${host}/embed/${id}?${options}enablejsapi=1&playsinline=1`;
};
