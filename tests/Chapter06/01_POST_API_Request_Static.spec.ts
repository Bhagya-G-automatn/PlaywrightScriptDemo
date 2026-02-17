import { test, expect } from '@playwright/test';
import postAPIRequest from '../../test-data/api_requests/POST_API_Request.json';

//import base url
test.use({
    baseURL: process.env.BASE_API_URL,
})

test('Create POST API request using static file in Playwright and Typescript', async ({ request }) => {
    //Create POST API Request
    const postAPIResponse = await request.post('/booking', { data: postAPIRequest });
    //To convert response into json format
    const jsonPOSTAPIResponse = await postAPIResponse.json();

    //null not to update the response
    //2-for proper spacing
    console.log('POST API Response is: ' + JSON.stringify(jsonPOSTAPIResponse, null, 2));

    //To check status code
    expect((postAPIResponse).status()).toBe(200);

    //To check status text
    expect((postAPIResponse).statusText()).toBe('OK');

    //To check header
    expect((postAPIResponse).headers()['content-type']).toContain('application/json');

    //To check property/key names in the response body
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('firstname');
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('lastname');

    expect(jsonPOSTAPIResponse.booking.bookingdates.checkin);
    expect(jsonPOSTAPIResponse.booking.bookingdates.checkout);

    //validate API response body
    expect(jsonPOSTAPIResponse.bookingid).toBeGreaterThan(0); //booking ID should be >0
    expect(jsonPOSTAPIResponse.booking.firstname).toBe('Fname2');
    expect(jsonPOSTAPIResponse.booking.lastname).toBe('Lname2');
});