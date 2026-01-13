// 示例表格数据控制器

// 生成随机数据
const generateTableData = (page, limit) => {
  const items = [];
  const total = 200; // 模拟总条数
  
  // 生成当前页的数据
  const start = (page - 1) * limit;
  const end = Math.min(start + limit, total);
  
  for (let i = start; i < end; i++) {
    items.push({
      id: i + 1,
      date: `2023-${(Math.floor(Math.random() * 12) + 1).toString().padStart(2, '0')}-${(Math.floor(Math.random() * 28) + 1).toString().padStart(2, '0')}`,
      name: `用户${i + 1}`,
      address: `北京市朝阳区第${i + 1}街道`
    });
  }
  
  return { total, items };
};

// 获取表格数据
exports.getTableList = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    // 生成模拟数据
    const { total, items } = generateTableData(parseInt(page), parseInt(limit));
    
    res.json({
      code: 20000,
      data: {
        total,
        items
      }
    });
  } catch (err) {
    next(err);
  }
};
