export const pickGroups = <T>(groupsArr: T[], eachComboSize: number): T[][] => {
    const res: T[][] = [];

    // console.log('groupsArr ', groupsArr)

    const pickNextGroup = (start: number, path: T[]) => {

        if (path.length === eachComboSize) {
            res.push([...path]);
            return;
        }

        for (let i = start; i < groupsArr.length; i++) {
            pickNextGroup(i + 1, [...path, groupsArr[i]]);
        }

    };


    pickNextGroup(0, []);

    // console.log('res', res)

    return res;
};

export function combineOnePerGroup(groupItemLists: string[][]): string[][] {
    let currentCombos: string[][] = [[]];

    for (const currentGroupItems of groupItemLists) {
        // console.log('currentGroupItems', currentGroupItems)
        const nextCombos: string[][] = [];
        for (const combo of currentCombos) {
            // console.log('combo', combo)

            for (const item of currentGroupItems) {
                // console.log('item', item)
                nextCombos.push([...combo, item]);
            }
        }

        // console.log('nextCombos', nextCombos)
        currentCombos = nextCombos;
    }

    return currentCombos;
}
