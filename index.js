const axios = require('axios');
const fs = require('fs');
require('dotenv').config({path: '.env'});


const apiKey = process.env.API_KEY;
// const baseUrl = 'https://fws09sh894.execute-api.us-east-1.amazonaws.com/beta';
const baseUrl = 'https://o2jyj8dvk8.execute-api.us-east-1.amazonaws.com/beta';
// const baseUrl = 'https://commonsku-api.prd.commonskuprd.com';
const clientName = "HireUp";
const projectName = "API Made Demo - ANTHEM"

async function getClient(client){
    return axios.get(`${baseUrl}/clients?client_name=${client}`,{
        headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
            'User-Agent': "nathan-script"
        }
    })
    .then((res) => {
        // console.log(res);
        return res.data.data;
    })
    .catch((err) => {
        console.log(err)
    })
};

async function makeProject(client, projectName){
    const {client_id} = client;
    return axios.post(`${baseUrl}/projects`,{
        "client_id": client_id,
        "project_name": projectName,
        "event_type": "Individual",
        "budget": "5000.00",
        "inhands_date": "2026-04-15",
        "starting_stage": "SALES ORDER",
        "created_by": "nathan+vandelay@commonsku.com",
        "order_rep": "nathan+vandelay@commonsku.com",
        "client_rep": "nathan+vandelay@commonsku.com"
    },{
        headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
            'User-Agent': "nathan-script"
        }
    })
    .then((res) => {
        return res.data.data;
    })
    .catch((err) => {
        console.log(err);
    })

};

async function getFormData(project){
    return axios.get(`${baseUrl}/sales_orders?project_number=${project}`,{
        headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
            'User-Agent': "nathan-script"
        }
    })
    .then((res) => {
        return res.data.data[0];
    })
    .catch((err) => {
        console.log(err);
    })
}

async function searchItem(){
    return axios.get(`${baseUrl}/product/search?product_sku=NKDC1963&asi_number=84863&source=esp`,{
        headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
            'User-Agent': "nathan-script"
        }
    })
    .then((res) => {
        return res.data;
    })
    .catch((err) => {
        console.log(err);
    })
};

async function addItemToProject(sr, formData){
    const catalog = Object.keys(sr)[0];
    const productId = Object.keys(sr[catalog])[0];
    const actualProductId = sr[catalog][productId].product_id; 


    return axios.post(`${baseUrl}/items/product`,{
        order_id: formData.order_uuid,
        parent_id: '553421569-848010853',
        source: catalog,
        currency_id: 'USD'
    },{
        headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
            'User-Agent': "nathan-script"
        }
    })
    .then((res) => {
        return res.data.data;
    })
    .catch((err) => {
        console.log(err.response.data);
    })

};

async function updateItemQuantity(item){
    const id = item.item_id;

    const itemDetail = await axios.get(`${baseUrl}/item/${id}`,{
       headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
            'User-Agent': "nathan-script"
        } 
    })
    .then((res) => {
        console.log("### itemId: ", res.data.item.item_id)
        return res.data;
    })
    .catch((err) => {
        console.log(err.response.data)
    })

    return axios.put(`${baseUrl}/breakdowns/${itemDetail.item.breakdowns[0].breakdown_id}`,{
        "size_id":"00001c69-803f-43e1-b8b6-2ffb28f6618b",
        "color_id":"000000c6-c89f-4e38-9577-5eed7f7dc328",
        "quantity":15
    },{
        headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
            'User-Agent': "nathan-script"
        } 
    })
    .then((res) => {
        return res.data;
    })
    .catch((err) => {
        console.log(err.response.data)
    })
};

async function addBreakdown(){

};

async function breakdownLoop(array, createItem){
    let resArray = [];

    for(let i = 1; i < array.length; i++){
        await axios.post(`${baseUrl}/breakdown`, {
            item_id: createItem.item_id,
            ...array[i]
        },{
          headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
            'User-Agent': "nathan-script"
        }  
        })
        .then((res) => {
            console.log(`${i+1} Variant details and quantity added`);
            resArray = resArray.concat(res.data.breakdown);
        })
        .catch((err) => {
            console.log(err.response.data);
        })
    }

    return resArray;
};

async function addDecorationLocation(item){
    return axios.post(`${baseUrl}/item-locations`, {
        item_id: item.item_id,
        item_location_title: 'Left Chest'
    }, {
        headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
            'User-Agent': "nathan-script"
        } 
    })
    .then((res) => {
        return res.data;
    })
    .catch((err) => {
        console.log(err.response.data);
    })
};

async function addDecorationDetails(){

};

async function uploadDecoFile(parentId, url){
    return axios.post(`${baseUrl}/file`, {
        parent_type: 'PROJECT',
        parent_id: parentId,
        url: url,
        file_display_name: 'logo file'
    }, {
        headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
            'User-Agent': "nathan-script"
        } 
    })
    .then((res) => {
        return res.data;
    })
    .catch((err) => {
        console.log(err.response);
    })
};

async function addArtwork(item_location_id, file_id, imprint_id, proof_id){
    return axios.post(`${baseUrl}/artwork`, {
        item_location_id: item_location_id,
        imprint_id: imprint_id,
        proof_id: proof_id,
        artwork_file_id: file_id,
        artwork_title: 'random logo',
        artwork_size: '2" wide square',
        artwork_color: 'cyan',
        artwork_repeat: 'no',
        artwork_notes: '',
        artwork_dimention_id: null
    }, {
       headers: {
            'x-api-key': apiKey,
            Accept: 'application/json',
            'User-Agent': "nathan-script"
        }  
    })
    .then((res) => {
        return res.data;
    })
    .catch((err) => {
        console.log(err.response);
    })
};

async function main(){
    // let project_id = '95e73367-4455-4a2d-83fe-4040db153fbb';
    let project_id = '';
    let project_number = '';
    let logo_url = 'https://www.shutterstock.com/image-vector/creative-modern-letter-u-logo-600nw-2657043749.jpg';
    let imprint_id = 'a3b76c2a-ffea-11e0-b240-1231392503bd';
    let proof_id = '950773f0-7b3d-11e0-819a-0800200c9a66';
    // Get Client info
    const clientInfo = await getClient(clientName);
    // use client info to make a project at the SO stage
    console.log({client_name: clientInfo[0].client_name});
    
    const project = await makeProject(clientInfo[0], projectName);
    console.log({project_id: project.project_id});
    console.log({project_number: project.project_number});
    project_id = project.project_id;
    project_number = project.project_number;
    console.log("Created Project")
    // get form details
    const formData = await getFormData(project_number);
    console.log({order_uuid: formData.order_uuid});
    console.log({order_number: formData.order_no});
    
    // Look up product
    const searchResult = await searchItem();
    console.log("searched for shirt")
    
    // add product to project
    const createItem = await addItemToProject(searchResult, formData);
    console.log('##########');
    console.log(createItem.item_id);
    console.log(createItem.item_name);
    console.log('########## Added shirt to order');
    
    // update item quantity and other details
    const updateItem = await updateItemQuantity(createItem);
    console.log('Updated initial quantity and variant details');
    // add breakdown of size_id and color_id variants (loop)
    let array = [
        {
            color_id: '000000c6-c89f-4e38-9577-5eed7f7dc328',
            size_id: '00001c69-803f-43e1-b8b6-2ffb28f6618b',
            quantity: 21
        },
        {
            color_id: '000000c6-c89f-4e38-9577-5eed7f7dc328',
            size_id: '0000050a-d192-4c6f-ab74-f9de511b4024',
            quantity: 22
        },
        {
            color_id: '000000c6-c89f-4e38-9577-5eed7f7dc328',
            size_id: '00000664-a0c5-43a0-a689-1098df233a45',
            quantity: 23
        },
        {
            color_id: '000000c6-c89f-4e38-9577-5eed7f7dc328',
            size_id: '00000011-be39-4c7e-9d83-52a8af5059f2',
            quantity: 24
        },
        {
            color_id: '000000c6-c89f-4e38-9577-5eed7f7dc328',
            size_id: '0000048e-cfdb-40a3-8b62-aade3f167594',
            quantity: 25
        },
        {
            color_id: '0000c228-929a-4837-bafe-5e2d6f6d6433',
            size_id: '00001c69-803f-43e1-b8b6-2ffb28f6618b',
            quantity: 26
        },
        {
            color_id: '0000c228-929a-4837-bafe-5e2d6f6d6433',
            size_id: '0000050a-d192-4c6f-ab74-f9de511b4024',
            quantity: 27
        },
        {
            color_id: '0000c228-929a-4837-bafe-5e2d6f6d6433',
            size_id: '00000664-a0c5-43a0-a689-1098df233a45',
            quantity: 28
        },
        {
            color_id: '0000c228-929a-4837-bafe-5e2d6f6d6433',
            size_id: '00000011-be39-4c7e-9d83-52a8af5059f2',
            quantity: 29
        },
        {
            color_id: '0000c228-929a-4837-bafe-5e2d6f6d6433',
            size_id: '0000048e-cfdb-40a3-8b62-aade3f167594',
            quantity: 30
        },
        
    ];
    const breakdownCreate = await breakdownLoop(array, createItem);
    // console.log(breakdownCreate)
    
    
    // add decoration location
    const decorationLocation = await addDecorationLocation(createItem);
    console.log('### Added decoration location');
    // console.log(decorationLocation.item_location);
    // add decoration details -- can't add item costs
    
    // project_id = '95e73367-4455-4a2d-83fe-4040db153fbb';
    // upload file for artwork
    const image = await uploadDecoFile(project_id, logo_url);
    console.log('### Uploaded image to project');
    // console.log(image.file.file_id);
    // add decoration artwork
    const artwork = await addArtwork(decorationLocation.item_location.item_location_id, image.file.file_id, imprint_id, proof_id);
    console.log('### configured artwork/ decoration details ');
    // console.log(artwork);
    console.log("You made a project through the API");
    console.log("YOU GO GLENN COCO!!");
};
main();

// let projectId = '95e73367-4455-4a2d-83fe-4040db153fbb';
// let order_uuid = 'e66efd94-6976-4cc9-8f86-bf87b2aadaa5';
// let item_id = 'a5a7695e-2d00-4946-af4e-a7b1885980b6';
// let item_location_id = 'aff318de-ab7c-4012-a25f-f06245601749';
// let logo_url = 'https://logo-icons.com/cdn/shop/files/291-logo-1711991296.916.svg';
// let file_id = 'b1ae9e3b-ee98-48bc-bf8e-58284ac507f6';
// let imprint_id = 'a3b76c2a-ffea-11e0-b240-1231392503bd';
// let proof_id = '950773f0-7b3d-11e0-819a-0800200c9a66';

// async function test(){
//     // const image = await uploadDecoFile(projectId, logo_url);
//     // console.log(image.file);

//     const artwork = await addArtwork(item_location_id, file_id, imprint_id, proof_id);
//     console.log(artwork);
// }
// // test()