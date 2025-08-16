import '@styles/globals.css';
import Nav from '@components/Nav';
import Provider from '@components/Provider';

/* this to export the metadata */

export const metadata = {
    tittle: "Promtopia",
    description : 'Descover & Share AI Promts'
}


const RootLayout = ({children}) =>{
  return(
    <html lang="en">
      <body>
        <Provider>
        <div className='main'>
          <div className="gradient"/>
        </div>
        <main className='app'>
          <Nav />
          {children}
        </main>
        </Provider>
      </body>
    </html>
  )
}

export default RootLayout;