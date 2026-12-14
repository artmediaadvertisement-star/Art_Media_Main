import { getApiConfig, postJson } from "@/services/apiClient";
import type { ContactInquiryPayload, ContactInquiryResponse } from "@/types/site";

/**
 * Planned backend endpoint contract (to be finalized with the backend developer):
 * POST {NEXT_PUBLIC_API_BASE_URL}/api/v1/inquiries
 * Request: ContactInquiryPayload
 * Expected 201/200 JSON: { referenceId: string, message?: string }
 */
const INQUIRY_ENDPOINT = "/api/v1/inquiries";

export async function submitCampaignInquiry(
  payload: ContactInquiryPayload,
  signal?: AbortSignal
): Promise<ContactInquiryResponse> {
  const { baseUrl } = getApiConfig();

  if (!baseUrl) {
    // Graceful mock simulation until backend REST endpoint is connected (Phase 9)
    await new Promise((resolve) => setTimeout(resolve, 650));
    const suffix = Date.now().toString(36).toUpperCase().slice(-5);
    return {
      ok: true,
      mode: "mock",
      referenceId: `AMA-PREVIEW-${suffix}`,
      message:
        "Preview submission recorded locally. Once the backend inquiry API is connected, submissions will route directly to the Art Media planning desk.",
    };
  }

  const apiResult = await postJson<
    ContactInquiryPayload,
    { referenceId?: string; message?: string }
  >(INQUIRY_ENDPOINT, payload, signal);

  return {
    ok: true,
    mode: "api",
    referenceId: apiResult.referenceId ?? "AMA-RECEIVED",
    message:
      apiResult.message ??
      "Thank you. Our Mumbai media planning desk has received your inquiry.",
  };
}
