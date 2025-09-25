const express = require('express');
const cors = require('cors')
const {createClient} = require('@supabase/supabase-js');
require('dotenv').config();

const app =  express();
const port = 3000;

app.use(cors({
	origin: 'https://accidentes-viales-implan.vercel.app'
}));

//supabase cliente
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);


app.get('/api/datos', async (req,res) => {
   const tipo = req.query.tipo;

   if(!tipo || tipo == "Todos"){

      const { data, error } = await supabase.rpc('obtener_accidentes_x_tipo');
      if(error) return res.status(500).json({error: error.message});
      return res.json(data);
   }

   const {data, error} = await supabase.rpc('filtro_accidentes', {tipo:tipo});
   if(error) return res.status(500).json({error: error.message});
   res.json(data);
});

app.get('/api/graficoBarras', async (req, res) => {
   console.log("Llamando a Supabase...");
   const { data, error } = await supabase.rpc('accidentes_importantes');
   if (error) {
      console.error("Error Supabase:", error);
      return res.status(500).json({ error: error.message });
   }
   console.log("Datos recibidos:", data);
   res.json(data);
});


app.get('/api/ciudad', async (req, res) => {
    const {data, error} = await supabase.rpc('ciudades_mayor_incidencias');
    if (error) {
      console.error("Error Supabase:", error);
      return res.status(500).json({ error: error.message });
    }
    console.log("Datos recibidos:", data);
    res.json(data);
});


app.listen(port, () =>{
	console.log(`Servidor corriendo en http//localhost:${port}`);
});


