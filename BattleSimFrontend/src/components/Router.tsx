import { createBrowserRouter } from 'react-router';
import { Layout } from './stats/StatPage';
import { People, loader } from '../test';
import { BattlePage } from './stats/BattleSimPage';
import { Landing } from './Opening';
import { Generals } from './generals/General';
import { Oracle } from './oracle/Oracle';



export const router = createBrowserRouter([

  {
    path: "/",
    element: <Landing/>,
    
  },
  {
    path: "/generals",
    element: <Generals/>
  },
  {
    path: "/battle",
    children: [
      {index: true, element: <Layout/>},
      {path: "quick", element:<BattlePage />}
    ]
  },
  {
    path: "/oracle",
    element:<Oracle />

  }
]);