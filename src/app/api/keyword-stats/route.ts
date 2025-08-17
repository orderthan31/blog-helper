import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const keyword = searchParams.get('keyword');

  const apiKey = process.env.NEXT_PUBLIC_NAVER_ADS_ACCESS_KEY;
  const secretKey = process.env.NEXT_PUBLIC_NAVER_ADS_SECRET_KEY;
  const customerId = process.env.NEXT_PUBLIC_NAVER_ADS_SEQ_NO;

  if (!apiKey || !secretKey || !customerId || !keyword) {
    return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
  }

  const timestamp = Date.now().toString();
  const method = 'GET';
  const uri = '/keywordstool';
  const signatureBase = `${timestamp}.${method}.${uri}`;
  const signature = crypto
    .createHmac('sha256', secretKey)
    .update(signatureBase)
    .digest('base64');

  const queryParams = new URLSearchParams({
    hintKeywords: keyword,
    showDetail: '1',
  }).toString();

  const response = await fetch(`https://api.naver.com/keywordstool?${queryParams}`, {
    method: 'GET',
    headers: {
      'X-Timestamp': timestamp,
      'X-API-KEY': apiKey,
      'X-Customer': customerId,
      'X-Signature': signature,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('Error from Naver API:', errorData);
    return NextResponse.json({ error: errorData }, { status: response.status });
  }

  const data = await response.json();
  return NextResponse.json(data);
}
