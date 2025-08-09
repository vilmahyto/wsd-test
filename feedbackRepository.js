// empty but you may use this if you wish

const count = async (value) => {
    const kv = await Deno.openKv();
    const result = await kv.get(["feedbacks", value.toString()]);
    return result.value ?? 0;
};

const increment = async (value) => {
    const kv = await Deno.openKv();
    const current = await kv.get(["feedbacks", value.toString()]);
    const count = (current.value ?? 0) +1 ;
    await kv.set(["feedbacks", value.toString()], count);
    return count;
};

export {count, increment};
