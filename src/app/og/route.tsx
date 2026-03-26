import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

const interRegular = fetch(
  new URL("../../../public/fonts/Inter/static/Inter-Regular.ttf", import.meta.url)
).then((res) => res.arrayBuffer());

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const postTitle = searchParams.get("title");
  const postSummary = searchParams.get("summary");
  const interRegularData = await interRegular;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "#252525",
        }}
      >
        <div
          style={{
            marginLeft: 190,
            marginRight: 190,
            display: "flex",
            fontSize: 120,
            fontFamily: "Inter Regular",
            letterSpacing: "-0.05em",
            fontStyle: "normal",
            paddingBottom: "20px",
            color: "white",
            lineHeight: "120px",
            whiteSpace: "pre-wrap",
          }}
        >
          {postTitle}
        </div>
        <div
          style={{
            marginLeft: 190,
            marginRight: 190,
            display: "flex",
            fontSize: 60,
            fontFamily: "Inter Regular",
            letterSpacing: "-0.05em",
            fontStyle: "normal",
            color: "gray",
            whiteSpace: "pre-wrap",
          }}
        >
          {postSummary}
        </div>
      </div>
    ),
    {
      width: 1920,
      height: 1080,
      fonts: [
        {
          name: "Inter Regular",
          data: interRegularData,
          style: "normal",
        },
      ],
    }
  ) as Response;
}
