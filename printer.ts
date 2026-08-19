class Printer{
    print(){
        console.log("I am a printer");
    }
}

class ColorPrinter extends Printer{
    print(){
        console.log("I am a color printer"); //method overiding
    }
}
const printer1 =new Printer();
printer1.print();
const colorprint1 =new ColorPrinter();
colorprint1.print();