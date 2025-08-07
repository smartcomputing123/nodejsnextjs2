// app/layout.js
export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Your App Title</title>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
