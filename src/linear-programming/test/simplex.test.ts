const { matrix, simplex } = require('../simplex.js');

const objective_value = (tableau) => tableau[tableau.length - 1][tableau[0].length - 1];

describe('simplex: ', () => {
    /**
     * Example according to: https://people.richland.edu/james/ictcm/2006/simplex.html
     * Maximize P = 40x + 30y subject to:
     *   x + 2y <= 16
     *   x +  y <= 9
     *  3x + 2y <= 24
     * Optimum: P = 330 at (x, y) = (6, 3).
     */
    it('solves the richland example', () => {
        let cT = [40, 30];
        let A = [[1, 2], [1, 1], [3, 2]];
        let b = [16, 9, 24];

        let tableau = simplex(matrix(A, b, cT));
        expect(objective_value(tableau)).toBeCloseTo(330, 6);
    });

    /**
     * More decision variables than tableau rows. This used to terminate
     * early (returning 20) because the pivot-column search only scanned
     * the first `rows` entries of the objective row.
     */
    it('solves a problem with more variables than constraints', () => {
        // Maximize x + 2y + 3z subject to x + y + z <= 10. Optimum: 30 at z = 10.
        let tableau = simplex(matrix([[1, 1, 1]], [10], [1, 2, 3]));
        expect(objective_value(tableau)).toBeCloseTo(30, 6);
    });

    /**
     * Chvatal's degenerate example: picking the largest coefficient cycles forever here.
     * Optimum: 1 at x = (1, 0, 1, 0).
     */
    it('does not cycle on a degenerate program', () => {
        let A = [[0.5, -5.5, -2.5, 9], [0.5, -1.5, -0.5, 1], [1, 0, 0, 0]];
        let tableau = simplex(matrix(A, [0, 0, 1], [10, -57, -9, -24]));
        expect(objective_value(tableau)).toBeCloseTo(1, 6);
    });

    it('solves a tableau after another one of a different size was built', () => {
        let tableau = matrix([[1, 2], [1, 1], [3, 2]], [16, 9, 24], [40, 30]);
        matrix([[1, 1, 1]], [10], [1, 2, 3]);
        expect(objective_value(simplex(tableau))).toBeCloseTo(330, 6);
    });

    it('returns an empty matrix when constraints and bounds mismatch', () => {
        expect(matrix([[1, 2]], [16, 9], [40, 30])).toEqual([]);
    });

    /**
     * Maximize x subject to -x + y <= 1. The pivot column has no positive
     * entry, so nothing bounds x. This used to loop forever.
     */
    it('throws on an unbounded program instead of looping', () => {
        expect(() => simplex(matrix([[-1, 1]], [1], [1, 0])))
            .toThrow('The linear program is unbounded.');
    });

    /**
     * Bounded, with optimum 8. A rounding error of about -1e-16 in the objective row used to be
     * taken for an improvement.
     */
    it('does not mistake a rounding error for an unbounded program', () => {
        let ret = simplex(matrix([[3, 1, -3], [0, -2, 0], [1, -2, 2], [-2, 2, -2]], [0, 8, 8, 6], [4, -1, -1]));

        expect(ret[4][8]).toBeCloseTo(8, 6);
    });

    it('leaves the caller\'s constraints and objective untouched', () => {
        let cT = [40, 30];
        let A = [[1, 2], [1, 1], [3, 2]];
        let b = [16, 9, 24];

        matrix(A, b, cT);

        expect(A).toEqual([[1, 2], [1, 1], [3, 2]]);
        expect(cT).toEqual([40, 30]);
        expect(b).toEqual([16, 9, 24]);
    });
});
