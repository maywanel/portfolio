import Image from 'next/image';

export function RequestLifecycle() {
  return <figure className="project-art request-art" aria-labelledby="request-caption">
    <figcaption id="request-caption" className="visual-caption">Webserv <span>One HTTP request</span></figcaption>
    <pre className="http-message"><code>{'GET /index.html HTTP/1.1\nHost: localhost:8002'}</code></pre>
    <ol className="request-flow">
      <li><div><strong>Accept &amp; read</strong><code>epoll_wait → accept → recv</code></div><p>Buffer incoming bytes until the headers are complete.</p></li>
      <li><div><strong>Parse &amp; route</strong><code>Host + request URI</code></div><p>Match the server and location, then check the allowed method.</p></li>
      <li><div><strong>Build the response</strong><code>www/fusion_web/index.html</code></div><p>Read the requested file. CGI routes run a child process instead.</p></li>
      <li><div><strong>Write to the socket</strong><code>EPOLLOUT → send → close</code></div><p>Buffer partial writes; close after the full response.</p></li>
    </ol>
    <div className="http-response"><code>HTTP/1.1 200 OK</code><span>Headers + HTML body</span></div>
    <p className="visual-note">Static-file example from the server’s configured route.</p>
  </figure>;
}

export function RaycastFrame() {
  return <figure className="project-art raycast-art" aria-labelledby="raycast-caption">
    <figcaption id="raycast-caption" className="visual-caption">cube3d <span>Rendered frame</span></figcaption>
    <div className="render-frame"><Image src="/cube3d-render.png" alt="A textured room rendered by cube3d from its supplied map, with stone walls, a tiled floor, and a patterned ceiling." width={1080} height={720} sizes="(max-width: 800px) 90vw, 45vw" /></div>
    <div className="render-caption"><code>.cub map → rays → pixels</code><p>A ray per screen column finds the wall distance and texture coordinate.</p></div>
  </figure>;
}
