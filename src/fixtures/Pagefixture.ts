import{test as basetest} from '@playwright/test'

import{LoginPage} from '../pages/LoginPage.js'

import{HomePage} from '../pages/HomePage.js'

import{searchresultpage} from '../pages/searchresultpage.js'

import{Productinfopage} from '../pages/Productinfopage.js'

import{checkoutpage} from '../pages/checkoutpage.js'


type pagefixture = {

    loginpage:LoginPage;
    homepage:HomePage;
    Searchresultpage:searchresultpage;
    productinfopage:Productinfopage;
    Checkoutpage:checkoutpage;
}

export let test = basetest.extend <pagefixture>({
   
    loginpage:async({page}, use)=>{

        let loginPage = new LoginPage(page);
        await use(loginPage);

    },

    homepage:async({page},use)=>{

       let homepage =  new HomePage(page);
       await use(homepage);
    },

    Searchresultpage:async({page},use)=>{

        let Searchresultpage = new searchresultpage(page);
        await use(Searchresultpage);
    },

    productinfopage:async({page},use)=>{

        let productinfopage = new Productinfopage(page);
        await use(productinfopage);
    },
    Checkoutpage:async({page},use)=>{

        let Checkoutpage = new checkoutpage(page);
        await use(Checkoutpage);
    }
})

export {expect} from '@playwright/test'