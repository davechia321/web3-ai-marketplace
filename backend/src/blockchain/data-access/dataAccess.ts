interface IDataAccess {
    create(data: any): any;
    findOne(data: DataAccessProps): any;
    find(data: DataAccessProps): any;
    update(data: DataAccessProps): any;
}

class DataAccess implements IDataAccess {
    dbModel:any;
    tableName: string;
    constructor(dbModel: any, tableName: string) {
        this.dbModel = dbModel;
        this.tableName = tableName;
    }
    async create(data: any) {
        const newData = new this.dbModel(data);
        const saveData = await newData.save();

        if (!saveData) {
            throw new Error(this.tableName + " Database Error");
        }

        return saveData;
    }
    async findOne({ filter }: DataAccessProps) {
        return this.dbModel.findOne(filter);
    }
    async find({ filter }: DataAccessProps) {
        return this.dbModel.find(filter);
    }
    async update({ filter, update }: DataAccessProps) {
        return this.dbModel.findOneAndUpdate(filter, update);
    }
    async remove({ filter }: DataAccessProps) {
        const res: any = await this.dbModel.deleteOne(filter);
        return { found: res.n, deleted: res.deletedCount };
    }
}