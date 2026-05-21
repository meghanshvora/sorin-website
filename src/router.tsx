import { createBrowserRouter } from 'react-router-dom'
import App from '@/App'
import AboutSorin from '@/pages/AboutSorin'
import Contact from '@/pages/Contact'
import Cookies from '@/pages/Cookies'
import Home from '@/pages/Home'
import InsightArticle from '@/pages/InsightArticle'
import Insights from '@/pages/Insights'
import Media from '@/pages/Media'
import OurApproach from '@/pages/OurApproach'
import Portfolio from '@/pages/Portfolio'
import PrivacyPolicy from '@/pages/PrivacyPolicy'
import Team from '@/pages/Team'
import TeamMember from '@/pages/TeamMember'
import TermsOfUse from '@/pages/TermsOfUse'
import HtmlExtensionRedirect from '@/components/HtmlExtensionRedirect'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about-sorin', element: <AboutSorin /> },
      { path: 'our-approach', element: <OurApproach /> },
      { path: 'team', element: <Team /> },
      { path: 'team/:slug', element: <TeamMember /> },
      { path: 'portfolio', element: <Portfolio /> },
      { path: 'insights', element: <Insights /> },
      { path: 'insights/:slug', element: <InsightArticle /> },
      { path: 'media', element: <Media /> },
      { path: 'contact', element: <Contact /> },
      { path: 'privacy-policy', element: <PrivacyPolicy /> },
      { path: 'cookies', element: <Cookies /> },
      { path: 'terms-of-use', element: <TermsOfUse /> },
      { path: '*', element: <HtmlExtensionRedirect /> },
    ],
  },
])
