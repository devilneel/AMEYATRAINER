export interface UserProfile {
  gender: "Male" | "Female";
  goal: string;
  ageGroup: string;
  activityLevel: "Sedentary" | "Lightly Active" | "Moderately Active" | "Highly Active";
  dietaryPreference: "Vegetarian" | "Non-Vegetarian" | "Eggetarian" | "Vegan";
  obstacles: string[];
  currentWeight: number; // in kg
  targetWeight: number; // in kg
  height: number; // in cm
  name: string;
  email: string;
  phone: string;
  bmi: number;
  bmiCategory: string;
  bmr: number;
  dailyCaloricTarget: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface MealPlanItem {
  id: string;
  mealType: "Breakfast" | "Mid-Morning" | "Lunch" | "Evening Snack" | "Dinner";
  original: string;
  swap: string;
  caloriesSaved: number;
  reason: string;
}

export interface SuccessStory {
  name: string;
  age: number;
  location: string;
  weightLost: string;
  duration: string;
  condition: string;
  beforeImg: string;
  afterImg: string;
  quote: string;
}
