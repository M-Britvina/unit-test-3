import { getLevel } from "../app";
import fetchData from "../http";

jest.mock('../http');

beforeEach(() => {
    jest.resetAllMocks();
});

test('return when response is ok', () => {
    fetchData.mockReturnValue({status: 'ok', level: 1});

    const result = getLevel(35);

    expect(fetchData).toHaveBeenCalledWith('https://server/user/35');
    expect(result).toBe('Ваш текущий уровень: 1');
});

test('return when response is error', () => {
    fetchData.mockReturnValue({status: 'error'});

    const result = getLevel(35);

    expect(fetchData).toHaveBeenCalledWith('https://server/user/35');
    expect(result).toBe('Информация об уровне временно недоступна');
});
