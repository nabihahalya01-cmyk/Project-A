export interface UserProfile {
  id: string;
  name: string;
  profilePicture: string | null;
}

export interface GetMeResponse {
  user: UserProfile;
}