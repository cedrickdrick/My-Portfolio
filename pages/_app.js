import '../styles/globals.css'
import Layout from '../components/Layout'

import Head from 'next/head';

function MyApp({ Component, pageProps }) {
    return (
        <Layout>
            <Head>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" />
            </Head>
            <Component {...pageProps} />
        </Layout>
    )
}

export default MyApp;
