import { NextRequest, NextResponse } from "next/server";

const TARGET_API_URL =
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "https://eshraqatalmustaqbal.com/api/v1";

async function handleProxy(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await context.params;
    const targetPath = (path || []).join("/");
    const url = new URL(req.url);
    const targetUrl = `${TARGET_API_URL}/${targetPath}${url.search}`;

    const headers = new Headers();
    req.headers.forEach((val, key) => {
      const lower = key.toLowerCase();
      if (!["host", "connection", "content-length"].includes(lower)) {
        headers.set(key, val);
      }
    });

    const init: RequestInit = {
      method: req.method,
      headers,
      cache: "no-store",
    };

    if (!["GET", "HEAD"].includes(req.method)) {
      try {
        const bodyBuffer = await req.arrayBuffer();
        if (bodyBuffer && bodyBuffer.byteLength > 0) {
          init.body = bodyBuffer;
        }
      } catch {
        // no body
      }
    }

    const backendRes = await fetch(targetUrl, init);

    const resHeaders = new Headers();
    backendRes.headers.forEach((val, key) => {
      const lower = key.toLowerCase();
      if (!["content-encoding", "content-length", "transfer-encoding"].includes(lower)) {
        resHeaders.set(key, val);
      }
    });

    const responseBody = await backendRes.arrayBuffer();
    return new NextResponse(responseBody, {
      status: backendRes.status,
      statusText: backendRes.statusText,
      headers: resHeaders,
    });
  } catch (error) {
    console.error("API Proxy Error:", error);
    return NextResponse.json(
      { success: false, message: "Proxy forwarding error", error: String(error) },
      { status: 502 }
    );
  }
}

export const GET = handleProxy;
export const POST = handleProxy;
export const PUT = handleProxy;
export const PATCH = handleProxy;
export const DELETE = handleProxy;
export const OPTIONS = handleProxy;
