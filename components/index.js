import{header,nav,main,footer} from "./components";
import* as storefrom "./store"
import Navigo from "navigo";
import { camelCase } from "lodash";

const router = new Navigo("/");
function render(state=store.home)
document.querySelector("#root").innerHTML=`
${header(state)}
${nav(store.nav)}
${main(state)}
${footer()}
`;

router.updatePageLinks()
router.on("/", () => render()).resolve();




router.on({
  "/": () => render(),
 
  '/:view': function(match) {
   
    const view = match?.data?.view ? camelCase(match.data.view) : "home";

   
    if (view in store) {
     
      render(store[view]);
    } else {
     render(store.viewNotFound);
      console.log(`View ${view} not defined`);
    }
  }
}).resolve();