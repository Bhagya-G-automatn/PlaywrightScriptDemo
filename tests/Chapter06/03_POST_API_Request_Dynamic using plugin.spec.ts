import { test, expect } from '@playwright/test';
import { formatAPIRequest } from '../../src/utils/APIHelper';
import fs from 'fs';
import path from 'path';
import { faker } from '@faker-js/faker';

//import base url
test.use({
    baseURL: process.env.BASE_API_URL,
});

test('Create POST API request using Dynamic api request body in Playwright and TestScript', async ({ request }) => {
    //Reading json request body
    //path of the request body
    const filePath = path.join(__dirname, '../../test-data/api_requests/Dynamic_POST_API_Request.json');
    //read API request body
    const jsonTemplate = fs.readFileSync(filePath, 'utf-8');

    //For runtime input
    const firstName=faker.person.firstName();
    const lastName=faker.person.lastName();
    const totalPrice=faker.number.int({min:100,max:50000});
    const additionalNeeds=faker.food.dish();


    //The value of array which needs to be updated into POST api request body at runtime
    const values = [firstName, lastName,totalPrice,additionalNeeds];

    //Updating the POST API request body
    const postAPIRequest = await formatAPIRequest(jsonTemplate, values)

    //Create POST API request
    const postAPIResponse = await request.post(`/booking`, { data: JSON.parse(postAPIRequest) });

    //Convert API into Json
    const jsonPOSTAPIResponse = await postAPIResponse.json();
    //print API response
    console.log('POST API Response in json format is: ' + JSON.stringify(jsonPOSTAPIResponse, null, 2));

    //validate API response
    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');

    //validating header    
    expect((postAPIResponse).headers()['content-type']).toContain('application/json');

    //To check property/key names in the response body
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('firstname');
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('lastname');

    expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkin');
    expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkout');


    //validating response body
    expect(jsonPOSTAPIResponse.bookingid).toBeGreaterThan(0);
    expect(jsonPOSTAPIResponse.booking.firstname).toBe(firstName);
    expect(jsonPOSTAPIResponse.booking.lastname).toBe(lastName);
    expect(jsonPOSTAPIResponse.booking.totalprice).toBe(totalPrice);
    expect(jsonPOSTAPIResponse.booking.additionalneeds).toBe(additionalNeeds);
    expect(jsonPOSTAPIResponse.booking.bookingdates.checkin).toBe('2019-01-01');
    expect(jsonPOSTAPIResponse.booking.bookingdates.checkout).toBe('2019-01-05')
});