import { getActivity } from "@/lib/github";

// GitHub fetches are already cached (1 h, 10 min with a token): visitors never hit the API.
export async function GET() {
  return Response.json(await getActivity());
}
