/**
 * ! Factory Method:
 * El patrón Factory Method permite crear objetos sin especificar
 * la clase exacta del objeto que se creará.
 *
 * En lugar de eso, delegamos la creación de objetos a subclases o métodos
 * que encapsulan esta lógica.
 *
 * * Es útil cuando una clase no puede anticipar la clase
 * * de objetos que debe crear.
 *
 * https://refactoring.guru/es/design-patterns/factory-method
 *
 */

import { COLORS } from "../helpers/colors.ts";


interface Hamburguer{
    prepare(): void;
} 

class CheeseHamburguer implements Hamburguer{
    prepare(): void {
        console.log('Preparando hamburguesa de %cqueso', COLORS.green);
    }
}

class ChickenHamburguer implements Hamburguer{
    prepare(): void {
        console.log('Preparando hamburguesa de %cpollo', COLORS.yellow);
    }       
}

class BeefHamburguer implements Hamburguer{
    prepare(): void {
        console.log('Preparando hamburguesa de %ccarne', COLORS.brown);
    }
}

class BeanHamburguer implements Hamburguer{
    prepare(): void {
        console.log('Preparando hamburguesa de %cfrijoles', COLORS.cyan);
    }
}

abstract class HamburguerFactory{
    protected abstract createHamburguer(): Hamburguer;

    orderHamburguer(): void{
        const hamburguer: Hamburguer = this.createHamburguer();
        hamburguer.prepare();
    }
}

class CheeseHamburguerFactory extends HamburguerFactory{
    override createHamburguer(): Hamburguer {
        return new CheeseHamburguer();
    }
}

class ChickenHamburguerFactory extends HamburguerFactory{
    override createHamburguer(): Hamburguer {
        return new ChickenHamburguer();
    }
}

class BeefHamburguerFactory extends HamburguerFactory{
    override createHamburguer(): Hamburguer {
        return new BeefHamburguer();
    }
}

class BeanHamburguerFactory extends HamburguerFactory{
    override createHamburguer(): Hamburguer {
        return new BeanHamburguer();
    }
}

function main(){
    let factory: HamburguerFactory;

    const type = prompt('Ingrese el tipo de hamburguesa (cheese, chicken, beef, bean):') || '';

    switch(type.toLowerCase()){
        case 'cheese':
            factory = new CheeseHamburguerFactory();
            break;
        case 'chicken':
            factory = new ChickenHamburguerFactory();
            break;
        case 'beef':
            factory = new BeefHamburguerFactory();
            break;
        case 'bean':
            factory = new BeanHamburguerFactory();
            break;
        default:
            console.log('Tipo de hamburguesa no válido');
            return;
    }

    factory.orderHamburguer();

}

main();