import prisma from "../lib/prisma.ts";
import { faker } from "@faker-js/faker";

//let obj = {"obs": faker.lorem.lines({ min: 0, max: 3 }), "name": faker.person.firstName(), "email": faker.internet.email(), "phone": faker.phone.number({ style: 'national' }), "description": faker.person.jobType()}
function setObs() {
    let obs = faker.helpers.maybe(() => faker.lorem.lines({ min: 0, max: 3 }) , { probability: 0.1 })

    if (obs == undefined) {
        return "";
    }
    return obs;
}

function setName() {
    let name = faker.helpers.maybe(() => faker.person.firstName() , { probability: 0.99 })

    if (name == undefined) {
        return "";
    }
    return name;
}

function setEmail() {
    let email = faker.helpers.maybe(() => faker.internet.email() , { probability: 0.5 })

    if (email == undefined) {
        return "";
    }
    return email;
}

function setPhone() {
    let phone = faker.helpers.maybe(() => faker.phone.number({ style: 'national' }) , { probability: 0.99 })

    if (phone == undefined) {
        return "";
    }
    return phone;
}

function setDescription() {
    let description = faker.helpers.maybe(() => faker.person.jobType() , { probability: 0.3 })

    if (description == undefined) {
        return "";
    }
    return description;
}

function createObj() {
    let obj = {
            "obs": setObs() , 
            "name": setName() , 
            "email": setEmail() , 
            "phone": setPhone() , 
            "description": setDescription(), 
        };
    
    return obj;
}

function contactsArray() {

    let contacts = faker.helpers.arrayElements([faker.helpers.maybe(() => createObj(), { probability: 1 }) , faker.helpers.maybe(() => createObj(), { probability: 1 }), faker.helpers.maybe(() => createObj(), { probability: 1 }), faker.helpers.maybe(() => createObj(), { probability: 1 }), faker.helpers.maybe(() => createObj(), { probability: 1 })]);

    // if (contacts == undefined) {
    //     return [];
    // }

    // for (let index = 0; index < contacts.length; index++) {
    //     if (contacts[index]==undefined) {
    //         contacts.splice(index, 1);
    //     }
    // }

    // if (contacts==[undefined]) {
    //     return [];
    // }

    return contacts;
}

function setActive() {
    let active = faker.helpers.maybe(() => true, { probability: 0.9 });

    if (active == undefined) {
        return false;
    }
    return true;
}

async function main() {
    const groups = await prisma.group.createMany({
        data: Array.from({length:20}, () => {

            return{
                name:faker.company.name(),
                brand:faker.word.noun(),
                address:faker.location.streetAddress(),
                country:faker.location.country(),
                locality:faker.location.county(),
                postalCode:faker.location.postalAddress(),
                email:faker.internet.email(),
                distance:faker.string.numeric({length:{min:1,max:3}, allowLeadingZeros: false}),
                website:faker.internet.url(),
                phone:faker.phone.number({ style: 'national' }),
                totalBedrooms:faker.number.int({ max: 50 }),
                rating:faker.number.int({ max: 5 }),
                totalOutlets:faker.number.int({ max: 20 }),
                obs:faker.lorem.lines(1),
                contacts:contactsArray(),
                active:setActive()
            };
        }),
        skipDuplicates:true,
    });

    const companies = await prisma.company.createMany({
        data: Array.from({length:100}, () => {
            return{
                name:faker.company.name(),
                abbr:faker.hacker.abbreviation(),
                nif:faker.string.numeric({length:9, allowLeadingZeros: false}),
                address:faker.location.streetAddress(),
                country:faker.location.county(),
                locality:faker.location.county(),
                postalCode:faker.location.postalAddress(),
                email:faker.internet.email(),
                distance:faker.string.numeric({length:{min:1,max:3}, allowLeadingZeros: false}),
                website:faker.internet.url(),
                phone:faker.phone.number({ style: 'national' }),
                contacts:contactsArray(),
                active:setActive()
            }
        })
    })
    
    const properties = await prisma.property.createMany({
        data: Array.from({length:100}, () => {
            return{
                name:faker.lorem.word({ length: { min: 7, max: 20 }, strategy: 'closest' }),
                type:faker.airline.aircraftType(),
                rnet:faker.string.numeric(5),
                nif:faker.string.numeric(9),
                address:faker.location.streetAddress(),
                country:faker.location.county(),
                locality:faker.location.county(),
                postalCode:faker.location.postalAddress(),
                email:faker.internet.email(),
                distance:faker.string.numeric({length:{min:1,max:3}, allowLeadingZeros: false}),
                website:faker.internet.url(),
                phone:faker.phone.number({ style: 'national' }),
                totalBedrooms:faker.number.int({ max: 50 }),
                rating:faker.number.int({ max: 5 }),
                totalOutlets:faker.number.int({ max: 20 }),
                obs:faker.lorem.lines(1),
                contacts:contactsArray(),
                active:setActive()
            }
        })
    })

}


main().then(async () =>{
    await prisma.$disconnect();
}).catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
})