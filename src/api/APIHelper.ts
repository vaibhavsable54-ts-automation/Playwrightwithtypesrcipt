import { APIRequestContext } from "@playwright/test";

export class APIHepler {

    private readonly request: APIRequestContext;
    private readonly Baseurl: string;

    constructor(request: APIRequestContext, Baseurl: string) {

        this.request = request;
        this.Baseurl = Baseurl;

    }

    //public HTTP method


    async getrequest(endpoint: string, requestheader?: Record<string, string>)       //?=optional in nature
    {
        let response = await this.request.get(`${this.Baseurl}${endpoint}`, { headers: requestheader });

        return {
            statuscode: response.status(),
            responsebody: await response.json()

        };

    }

    async postrequest(endpoint: string, Bodydata: object, requestheader?: Record<string, string>)       //?=optional in nature
    {
        let response = await this.request.post(`${this.Baseurl}${endpoint}`, { headers: requestheader, data: Bodydata });

        return {
            statuscode: response.status(),
            responsebody: await response.json()

        };

    }

    async updaterequest(endpoint: string, Bodydata: object, requestheader?: Record<string, string>)       //?=optional in nature
    {
        let response = await this.request.patch(`${this.Baseurl}${endpoint}`, { headers: requestheader, data: Bodydata });

        return {
            statuscode: response.status(),
            responsebody: await response.json()

        };

    }

    async deleterequest(endpoint: string, requestheader?: Record<string, string>) {
        let response = await this.request.delete(`${this.Baseurl}${endpoint}`, { headers: requestheader });

        return {
            statuscode: response.status(),
            responsebody: response.statusText()

        };
    }

}