import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveSearch = async (text: string) => {
    try {
        await AsyncStorage.setItem('searchText', text);
    } catch (e) {
        console.log('Save error', e);
    }
};

export const getSearch = async (): Promise<string> => {
    try {
        const value = await AsyncStorage.getItem('searchText');
        return value ?? '';
    } catch {
        return '';
    }
};
