type UnionType = number | string;
let input: UnionType;

function handleUnionType(input: UnionType): void {
    if (typeof input === 'number') {
        if (input % 2 === 0){
            console.log(`Đây là số chẵn`);
        }
        else {
            console.log(`Đây là số lẻ`);
        }
    }
    if (typeof input === 'string'){
        console.log(`output: ${input.length} ký tự`);
    }
}
handleUnionType(10);
handleUnionType("Hello, TypeScript!");