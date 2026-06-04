import puter from "@heyputer/puter.js";

export const signIn = async () => await puter.auth.signIn();

export const signOut = () => puter.auth.signOut();

export const getCurrentUser = () => {
    try {
        return puter.auth.getUser();
    } catch {
        return null;
    }
}

export const createProject = async ({ item, visibility }: { item: any, visibility: string }) => {
    try {
        const projects = await getProjects();
        const updatedProjects = [item, ...projects.filter((p: any) => p.id !== item.id)];
        await puter.kv.set('projects', JSON.stringify(updatedProjects));
        return item;
    } catch (error) {
        console.error("Error creating project:", error);
        return null;
    }
}

export const getProjects = async () => {
    try {
        const projects = await puter.kv.get('projects');
        return projects ? JSON.parse(projects) : [];
    } catch (error) {
        console.error("Error getting projects:", error);
        return [];
    }
}

export const getProjectById = async ({ id }: { id: string }) => {
    try {
        const projects = await getProjects();
        return projects.find((p: any) => p.id === id) || null;
    } catch (error) {
        console.error("Error getting project by id:", error);
        return null;
    }
}