import { Student } from './student';

export class Master extends Student {
    spec: string;

    constructor (name: string, avgMark: number, spec: string) {
        super(name, avgMark);
        this.spec = spec;
    }

    override getScholarship(m: number = 0): number {
        return Math.round(super.getScholarship() + Number(m));
    }
}

