export const mockGenerateAd = async (transcript) => {
  await new Promise((res) => setTimeout(res, 2000));

  return {
    transcription: transcript,
    caption:
      "🥭 Fresh Hapus Aam aa gaye hain! Meetha, juicy aur bilkul fresh 😍 Sirf ₹600 per dozen!",
    hashtags: ["#FreshMangoes", "#HapusAam", "#LocalBusiness"],
    image_url:
      "https://images.unsplash.com/photo-1590080877777-3e4f3a1c9e7a",
  };
};
