import {test, expect } from '@playwright/test';
import {getPOSTAPIRequestBody} from '../../src/utils/APIHelper';
import { faker } from '@faker-js/faker';

//Fetch Base API URL from .ENV file
test.use({
    baseURL:process.env.BASE_API_URL
});

test('Create GET API Request in Playwright & Typescript',async({request})=>{
    const fname=faker.person.firstName();
    const lname=faker.person.lastName();
    const totalPrice=faker.number.int({min:1000,max:50000});
    const additionalneeds=faker.food.dish();

  const postAPIRequest=await getPOSTAPIRequestBody(fname,lname,totalPrice,
    true,additionalneeds,"2025-11-01","2025-11-04");

    //Create POST API Request
    const postAPIResponse=await request.post('/booking',{ data:postAPIRequest });

    //print JSON response
    const jsonPOSTAPIResponse=await postAPIResponse.json();
    console.log("POST API Request response is: "+JSON.stringify(jsonPOSTAPIResponse,null,2));
  
    //validate response
    expect(postAPIResponse.status()).toBe(200);
    expect(postAPIResponse.statusText()).toBe('OK');

    //validate header
    expect(postAPIResponse.headers()['content-type']).toContain('application/json');

    //validate response
    expect(jsonPOSTAPIResponse.bookingid).toBeGreaterThan(0);
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('firstname');
    expect(jsonPOSTAPIResponse.booking).toHaveProperty('lastname');
    expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkin');
    expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty('checkout');

    //validate response value
    expect(jsonPOSTAPIResponse.booking.firstname).toBe(fname);
    expect(jsonPOSTAPIResponse.booking.lastname).toBe(lname);
    expect(jsonPOSTAPIResponse.booking.additionalneeds).toBe(additionalneeds);
    expect(jsonPOSTAPIResponse.booking.bookingdates.checkin).toBe('2025-11-01');
    expect(jsonPOSTAPIResponse.booking.bookingdates.checkout).toBe('2025-11-04');

    const bookingId=await jsonPOSTAPIResponse.bookingid;
    console.log('BookingId is: '+bookingId);

    //Get API Request
    const getAPIResponse=await request.get(`/booking/${bookingId}`);

    const getAPIJSONResponse=await getAPIResponse.json();
    console.log('GET API response is: '+JSON.stringify(getAPIJSONResponse,null,2));

    //validate response status code,text
    expect(getAPIResponse.status()).toBe(200);
    expect(getAPIResponse.statusText()).toBe('OK');


});
