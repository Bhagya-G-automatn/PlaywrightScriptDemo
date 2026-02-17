import { test, expect } from '@playwright/test';
import { getPOSTAPIRequestBody } from '../../src/utils/APIHelper';
import { fa, faker } from '@faker-js/faker';

//Fetch Base API URL from .ENV file
test.use({
    baseURL: process.env.BASE_API_URL
});

test('Create GET API request using query parameters using Playwright and Typescript', async ({ request }) => {
    //create random parameters using faker
    const firstname = faker.person.firstName();
    const lastname = faker.person.lastName();
    const totalprice = faker.number.int({ min: 1000, max: 50000 });
    const additionalneeds = faker.food.dish();

    const postAPIRequest = await getPOSTAPIRequestBody(firstname, lastname, totalprice,
        true, additionalneeds, "2025-11-01", "2025-11-04");

    //Create POST API Request
    const postAPIResponse = await request.post('/booking', { data: postAPIRequest });

    //print JSON response
    const jsonPOSTAPIResponse = await postAPIResponse.json();
    console.log("POST API Request response is: " + JSON.stringify(jsonPOSTAPIResponse, null, 2));

    //validate POST API response 
    expect((postAPIResponse).status()).toBe(200);
    expect((postAPIResponse).statusText()).toBe('OK');

    //validate headers
    expect((postAPIResponse).headers()['content-type']).toContain('application/json');

    //validate key property
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('firstname');
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('firstname');

    //validate repsonse value
    expect(jsonPOSTAPIResponse.bookingid).toBeGreaterThan(0);
    expect(jsonPOSTAPIResponse.booking.firstname).toContain(firstname);
    expect(jsonPOSTAPIResponse.booking.lastname).toContain(lastname);

    const bookingId = await jsonPOSTAPIResponse.bookingid;
    console.log('Booking Id is : ' + bookingId);

    //Create Get API request
    const getAPIResponse = await request.get(`/booking/`, {
        params: {
            firstname: firstname,
            lastname: lastname
        },
    });

    //validate status code
    expect(getAPIResponse.status()).toBe(200);
    expect(getAPIResponse.statusText()).toBe('OK');

    //Print GET API Response in JSON format
    const jsonGETAPIResponse = await getAPIResponse.json();
    console.log('GET API query parameter response is: ' + JSON.stringify(jsonGETAPIResponse, null, 2));
});

