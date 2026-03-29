import { NextRequest, NextResponse } from "next/server";

 export  async function POST(req:NextRequest) {
    const body= await req.json()
	const response = await fetch(
		"https://router.huggingface.co/hf-inference/models/cardiffnlp/twitter-xlm-roberta-base-sentiment",
		{
			headers: {
				Authorization: `Bearer ${process.env.HF_TOKEN}`,
				"Content-Type": "application/json",
			},
			method: "POST",
			body: JSON.stringify({
                inputs:body.texto
            }),
		}
	);
	const data = await response.json();
	return NextResponse.json(data);
};