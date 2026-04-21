import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true // Required for client-side usage in Vite
});

export const getFoodRecommendation = async (preference, craving, time) => {
  try {
    const prompt = `
      You are a smart food assistant for Telangana, India.
      The user is ${preference}, craving ${craving} food, at ${time} time.
      Suggest ONE authentic Telangana dish that fits this context.
      
      Return ONLY a JSON object with this exact structure:
      {
        "dishName": "Name of the dish",
        "description": "Short appetizing description (max 15 words)",
        "healthyAlternative": "A healthier version or substitute available in Telangana",
        "alternativeBenefits": "One sentence on why it is healthier",
        "funFact": "One short local secret about this dish in Telangana",
        "category": "Biryani" // Must be exactly one of: Biryani, Tiffin, Meal, Snack, Dessert
      }
    `;

    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" }
    });

    const text = chatCompletion.choices[0]?.message?.content || "{}";
    const data = JSON.parse(text);

    // Stable high-quality Unsplash IDs for Telangana-coded food
    const imageIds = {
      'Biryani': '1589187771213-3dec07b676a6',
      'Tiffin': '1512621776951-a57141f2eefd',
      'Meal': '1546069901-ba9599a7e63c',
      'Snack': '1606491956689-2ea0127ce39c',
      'Dessert': '1589119908995-c6841fb5d89e'
    };
    
    const id = imageIds[data.category] || '1546833999-b9f581a1996d';
    data.imageUrl = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

    return data;
  } catch (error) {
    console.error("Groq AI Recommendation Error:", error);
    return {
      dishName: "Telangana Thali",
      description: "A balanced assortment of local flavors and seasonal vegetables.",
      healthyAlternative: "Millet-based Thali",
      alternativeBenefits: "Lower glycemic index and higher fiber content.",
      funFact: "Telangana meals often feature unique spice blends found nowhere else.",
      category: "Meal",
      imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
    };
  }
};
