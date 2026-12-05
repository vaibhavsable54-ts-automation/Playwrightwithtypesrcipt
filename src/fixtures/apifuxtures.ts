import {test as basetest} from '@playwright/test';
import {APIHepler} from '../api/APIHelper.js'


//defining my own api fixtures:

type apifixtures = {

    apihelper:APIHepler
}

export let test = basetest.extend <apifixtures>({
   
    apihelper:async({request}, use)=>{

        let apihelper = new APIHepler(request,process.env.API_BASE_URL!);
        await use(apihelper);

    }

    
})

export {expect} from '@playwright/test'