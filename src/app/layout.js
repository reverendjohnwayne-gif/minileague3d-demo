import './globals.css'

export const metadata = {
  title: 'MiniLeague 3D | Custom 3D Printed Baseball Figures',
  description: 'Turn your little league photos into premium 3D printed action figures.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
