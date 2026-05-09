import {test, expect} from '@playwright/test';
var userid;
//fullparrallel - false - to run the tests in sequence, as we have to create user first and then update the same user.
// so we need to run the tests in sequence. 
// If we run the tests in parallel, then there is a possibility 
// that the update test will run before the create test, which will fail the update test as there will be no user to update.  
test('Get user', async ({request}) => {

    const response = await request.get('https://jsonplaceholder.typicode.com/todos/1');
    expect(response.status()).toBe(200);
    console.log(await response.json())
})

test('Create user', async ({request}) => {

    const response = await request.post('https://jsonplaceholder.typicode.com/todos', {
        data: {
            name: 'Tom',
            job: 'CM',
            
        },
        headers: {
            'Accept': 'application/json',
        }
    });

    expect(response.status()).toBe(201);
    console.log(await response.json());

    var res = await response.json()
    userid = res.id


});

test ('Update user', async ({request}) => {

    const response = await request.put('https://jsonplaceholder.typicode.com/todos/'+userid, { 
        data: {
            name: 'Tom',
            job: 'CEO',         
        },
        headers: {
            'Accept': 'application/json',
        }
    });

        expect(response.status()).toBe(200);
        console.log(await response.json());     
});
