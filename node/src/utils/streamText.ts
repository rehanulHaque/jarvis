import process from 'process'

export function streamText(text:string){
    const words = text.split(" ")
    let index = 0;
    function writeChunk(){
        if(index <words.length){
            process.stdout.write(words[index] + " ");
            index++;
            setTimeout(writeChunk, 100);
        }else{
            process.stdout.write("\n");
        }
    }
    writeChunk()
}