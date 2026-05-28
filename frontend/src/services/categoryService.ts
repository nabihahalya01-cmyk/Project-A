import { apiFetch } from "./apiService";
import { Category, TypeCategory } from "@/src/types/category";

export async function getCategories(): Promise<Category[]> {
  const response = await apiFetch("/categories");
  return response.data;
}

export async function getCategoryGroups(): Promise<TypeCategory[]> {
  const response = await apiFetch("/categories/type-categories");

  return response.data;
}