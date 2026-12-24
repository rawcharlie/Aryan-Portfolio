import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") return NextResponse.json({error:"Invalid payload"},{status:400});
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !EMAIL_PATTERN.test(email) || message.length < 10) {
    return NextResponse.json(
      {
        error:
          "Please provide a valid name, email address, and message (at least 10 characters).",
      },
      { status: 400 }
    );
  }

  const env = process.env;
  let url = env.CONTACT_WEBHOOK_URL;
  const headers: Record<string,string> = {"Content-Type":"application/json"};
  let data: Record<string,string> = subject ? {name,email,subject,message} : {name,email,message};
  if(env.CONTACT_PROVIDER==="resend"){
    url=undefined;
    if(env.RESEND_API_KEY && env.CONTACT_FROM_EMAIL && env.CONTACT_TO_EMAIL){
      url="https://api.resend.com/emails";
      headers.Authorization="Bearer "+env.RESEND_API_KEY;
      data={from:env.CONTACT_FROM_EMAIL,to:env.CONTACT_TO_EMAIL,reply_to:email,subject:subject ? `Website inquiry: ${subject}` : "Website inquiry",text:name+" via "+email+(subject ? `\nSubject: ${subject}` : "")+"\n\n"+message};
    }
  } else if(env.CONTACT_PROVIDER==="supabase"){
    url=undefined;
    if(env.SUPABASE_URL && env.SUPABASE_SECRET_KEY){
      url=env.SUPABASE_URL+"/rest/v1/inquiries";
      headers.apikey=env.SUPABASE_SECRET_KEY;
    }
  }
  if (!url) return NextResponse.json({error:"Contact delivery is not configured"},{status:503});
  try {
    const result = await fetch(url,{method:"POST",headers,body:JSON.stringify(data),signal:AbortSignal.timeout(10000),redirect:"error"});
    if (result.ok) return NextResponse.json({ok:true});
  } catch { /* Report delivery failures without exposing configuration. */ }
  return NextResponse.json({error:"Delivery failed"},{status:502});
}
