jest.mock('sync-request', () => ({ __esModule: true, default: jest.fn() }));

import request from 'sync-request'
import { create_request } from '../index'

describe('economic data: ', () => {
    it('does not send a request when it is imported', () => {
        expect(request).not.toHaveBeenCalled();
    });

    it('builds a World Bank v2 address', () => {
        expect(create_request(['usa', 'chn'], 2000, 2010, 'NY.GDP.PCAP.CD'))
            .toEqual('https://api.worldbank.org/v2/countries/usa;chn/indicators/NY.GDP.PCAP.CD?date=2000:2010&format=json');
    });
});
