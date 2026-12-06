interface User{
    name: string;
    age: number;
    email: string;
    auth: boolean  ;
    balance: number;
    program: string[]
}

const newUser: User = {
    name: 'Tom',
    age: 23,
    email: 'er@gmail.com',
    auth: true,
    balance: 456.78,
    program: ['JS', 'TS']
}

console.log(newUser)