//Một số kiểu generic hay dùng
// 1.Mảng 

let numbers : number[]=[1,2,3,4];
let students: Array<string>=["hoa ","hồng","nhung"];

//2.Record:bản ghi
const userInfo: Record<string, number | string >={
    name:"Hoa",
    age: 23
}

//3.Partial:tuỳ chọn
interface User{
    name:string,
    age:number,
    address:string
}
const std1 :Partial<User>={
    name:"hoa",
}

//4.Readonly:Chỉ đọc(hiển thị) không cập nhật dữ liệu
interface Score{
    math:number,
    physic:number
}
const score : Readonly<Score>={
    math:9,
    physic:4
}
//score.math=7; //lỗi 

// 5.Pick:Chọn 
interface Contact{
    phone:string,
    email:string,
    address:string
}
let contact : Pick<Contact,"phone" | "email">={
    phone:"1241231",
    email:"dfgf"
}

//6.Omit:loại bỏ 1 số key khôg cần thiết