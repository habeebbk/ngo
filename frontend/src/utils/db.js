import localforage from 'localforage';

// Initialize the offline storage
localforage.config({
    name: 'NGO_Village_Data',
    storeName: 'records' // Should be alphanumeric, with underscores.
});

export const saveRecordOffline = async (record) => {
    const id = Date.now().toString();
    record.offlineId = id;
    record.synced = false;
    
    await localforage.setItem(id, record);
    return id;
};

export const getOfflineRecords = async () => {
    const records = [];
    await localforage.iterate((value, key) => {
        if (!value.synced) {
            records.push(value);
        }
    });
    return records;
};

export const markRecordSynced = async (id) => {
    const record = await localforage.getItem(id);
    if (record) {
        record.synced = true;
        await localforage.setItem(id, record);
    }
};

export const deleteOfflineRecord = async (id) => {
    await localforage.removeItem(id);
};
