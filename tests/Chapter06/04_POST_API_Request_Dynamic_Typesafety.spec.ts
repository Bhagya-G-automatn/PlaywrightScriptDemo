import { test, expect } from '@playwright/test';
import { getPOSTAPIRequestBody } from '../../src/utils/APIHelper';
import { faker } from '@faker-js/faker';

test.use({
    baseURL: process.env.BASE_API_URL
});

test('Create Dynamic POST API Request using Typesafety in Playwright and Typescript', async ({ request }) => {

    //To create dynamic values for request body
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({ min: 1000, max: 50000 });
    const additionalNeeds = faker.food.dish();

    const postAPIRequest = await getPOSTAPIRequestBody(firstName, lastName, totalPrice,
        true, additionalNeeds, "2025-12-20", "2025-12-25");

    //Create POST API Request
    const postAPIResponse = await request.post('/booking', { data: postAPIRequest });

    //print JSON response
    const jsonPOSTAPIResponse = await postAPIResponse.json();
    console.log('POST API response is: ' + JSON.stringify(jsonPOSTAPIResponse, null, 2));

    //validate response
    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');

    //validating header   
    expect((postAPIResponse).headers()['content-type']).toContain('application/json');

    //validate reponse propertry/keys
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('firstname');
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('lastname');
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('totalprice');

    //validate reponse values
    expect(jsonPOSTAPIResponse.bookingid).toBeGreaterThan(0);
    expect(jsonPOSTAPIResponse.booking.firstname).toBe(firstName);
    expect(jsonPOSTAPIResponse.booking.lastname).toBe(lastName);
    expect(jsonPOSTAPIResponse.booking.totalprice).toBe(totalPrice);
    expect(jsonPOSTAPIResponse.booking.additionalneeds).toBe(additionalNeeds);
    expect(jsonPOSTAPIResponse.booking.bookingdates.checkin).toBe('2025-12-20');
    expect(jsonPOSTAPIResponse.booking.bookingdates.checkout).toBe('2025-12-25');
})
