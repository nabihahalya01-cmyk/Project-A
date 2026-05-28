import { apiFetch } from "./apiService";
import {
  PopularVenue,
  OwnerVenue,
  OwnerVenueDetail,
  CreateVenuePayload,
} from "@/src/types/venue";

// =========================
// PUBLIC
// =========================

export async function getPopularVenues(): Promise<PopularVenue[]> {
  const response = await apiFetch("/venues/popular");
  return response.data;
}

export const getVenueBySlug = async (slug: string) => {
  return apiFetch(`/venues/${slug}`);
};

export const searchVenues = async (keyword: string) => {
  return apiFetch(`/venues?search=${keyword}`);
};

// =========================
// OWNER VENUES
// =========================

export async function getOwnerVenues(): Promise<OwnerVenue[]> {
  const response = await apiFetch("/owner/venues", {
    credentials: "include",
  });

  return response.data;
}

export async function getOwnerVenueDetail(
  id: number
): Promise<OwnerVenueDetail> {
  const response = await apiFetch(`/owner/venues/${id}`, {
    credentials: "include",
  });

  return response.data;
}

export async function createOwnerVenue(payload: CreateVenuePayload) {
  return apiFetch("/owner/venues", {
    method: "POST",
    credentials: "include",
    body: JSON.stringify(payload),
  });
}

export async function updateOwnerVenue(
  id: number,
  payload: CreateVenuePayload
) {
  return apiFetch(`/owner/venues/${id}`, {
    method: "PUT",
    credentials: "include",
    body: JSON.stringify(payload),
  });
}

export async function deleteOwnerVenue(id: number) {
  return apiFetch(`/owner/venues/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
}