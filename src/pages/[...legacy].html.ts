import type { APIRoute } from 'astro';
import { legacyRoutes } from '../data/legacy';

export function getStaticPaths() {
  return legacyRoutes.map((route) => ({ params: { legacy: route.path }, props: { to: route.to } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page moved · Kaviyarasan Ganesamoorthy</title><meta http-equiv="refresh" content="0;url=${props.to}"><meta name="robots" content="noindex"><link rel="canonical" href="https://kaviyarsan2004.github.io${props.to}"></head><body><p>This project has a new home. <a href="${props.to}">Continue to the updated page</a>.</p></body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
